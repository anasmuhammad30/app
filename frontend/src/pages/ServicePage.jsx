import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { services } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ServicePage = () => {
  const { serviceId } = useParams();
  const { toast } = useToast();
  const service = services.find(s => s.id === serviceId);
  
  const [currentQuizStep, setCurrentQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const handleQuizAnswer = (questionIndex, answer) => {
    setQuizAnswers({
      ...quizAnswers,
      [questionIndex]: answer
    });
  };

  const handleNextQuestion = () => {
    if (currentQuizStep < service.quiz.length - 1) {
      setCurrentQuizStep(currentQuizStep + 1);
    } else {
      setShowResults(true);
      toast({
        title: "Quiz Completed!",
        description: "Based on your answers, we'll recommend the best treatment plan for you.",
      });
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuizStep > 0) {
      setCurrentQuizStep(currentQuizStep - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuizStep(0);
    setQuizAnswers({});
    setShowResults(false);
  };

  const currentQuestion = service.quiz[currentQuizStep];
  const isAnswered = quizAnswers[currentQuizStep] !== undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm text-blue-600 font-medium mb-2">
                {service.category}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {service.longDescription}
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="text-2xl font-bold text-blue-600">
                  {service.price}
                </div>
                <div className="text-gray-500">
                  Initial consultation
                </div>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Get Started Today
              </Button>
            </div>
            <div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Find Your Perfect Treatment
          </h2>
          <p className="text-xl text-gray-600">
            Answer a few questions to get personalized recommendations
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          {!showResults ? (
            <>
              <CardHeader>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-sm text-gray-500">
                    Question {currentQuizStep + 1} of {service.quiz.length}
                  </div>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuizStep + 1) / service.quiz.length) * 100}%` }}
                    />
                  </div>
                </div>
                <CardTitle className="text-xl">
                  {currentQuestion.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={quizAnswers[currentQuizStep] || ''}
                  onValueChange={(value) => handleQuizAnswer(currentQuizStep, value)}
                  className="space-y-3"
                >
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label 
                        htmlFor={`option-${index}`} 
                        className="flex-1 cursor-pointer"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handlePreviousQuestion}
                    disabled={currentQuizStep === 0}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft size={16} />
                    Previous
                  </Button>
                  <Button
                    onClick={handleNextQuestion}
                    disabled={!isAnswered}
                    className="flex items-center gap-2"
                  >
                    {currentQuizStep === service.quiz.length - 1 ? 'Complete' : 'Next'}
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Perfect! We've found your match
              </h3>
              <p className="text-gray-600 mb-8">
                Based on your answers, <strong>{service.title}</strong> appears to be 
                an excellent fit for your goals. Let's get you started with a personalized 
                treatment plan.
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={restartQuiz} variant="outline">
                  Retake Quiz
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Start My Treatment - {service.price}
                </Button>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ServicePage;
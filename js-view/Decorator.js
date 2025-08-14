/*
Дан класс, который реализуют HTTP-метод GET. Необходимо модифицировать поведение класса без внесения правок в исходный код класса. Необходимо применить паттерн "декоратор"
const AUTHORIZED_COOKIE = {
  Authorization: "Bearer TOKEN"
}
 
class GetRequest {
  async do(url, options) {
    return await fetch(url, { ...options, method: "GET" });
  }
}
Необходимо реализовать класс LoggerDecorator, с помощью которого будет происходить логирование наших запросов
Необходимо реализовать класс InterceptorDecorator, с помощью которого мы бы подставляли в заголовки запросов токен авторизации
*/

// Answer

// В качестве решения кандидат приведет реализации двух вышеописанных классов. Отдельным плюсом будет, если кандидат выделит общий функционал в третий класс Decorator и отнаследуется от него
class Decorator {
  constructor(request) {
    this.request = request;
  }
 
  async do(url, options) {
    return this.request.do(url, options);
  }
}
 
 
class LoggerDecorator extends Decorator {
  async do(url, options) {
    console.info(`[Logger] :: ${url}`);
 
    return super.do(url, options);
  }
}
 
class InterceptorDecorator extends Decorator {
  async do(url, options) {
   
    return super.do(url, {...options, headers: AUTHORIZED_COOKIE });
  }
}
 
const getRequest = new GetRequest();
 
const withLoggerGetRequest = new LoggerDecorator(getRequest);
const withInterceptorGetRequest = new InterceptorDecorator(getRequest);
 
withLoggerGetRequest.do("https://httpbin.org/cookies")
withInterceptorGetRequest.do("https://httpbin.org/cookies")
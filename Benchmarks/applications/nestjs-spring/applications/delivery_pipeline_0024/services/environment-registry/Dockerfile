FROM maven:3.9.16-eclipse-temurin-25@sha256:93b8a14ea2f412782e4e842651273b4d903e35cc496284f178fbbe2d67d00976 AS build
WORKDIR /src
COPY pom.xml ./
COPY src ./src
RUN mvn -o -C -q -DskipTests package || mvn -C -q -DskipTests package

FROM eclipse-temurin:25.0.5_8-jre-alpine-3.24@sha256:e1898fd6a11fc965a994d8ace186fd3585aeb636cf8f05f47a723fcfee0b0918
WORKDIR /app
COPY --from=build /src/target/environment-registry-1.0.0.jar /app/service.jar
USER 1000:1000
CMD ["java", "-jar", "/app/service.jar"]

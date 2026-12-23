FROM maven:3.9.16-eclipse-temurin-11@sha256:7bb84a451705605a47d24eb844d4d9ab03e33e131a507db76aafe25db3907f64 AS build
WORKDIR /src
COPY pom.xml ./
COPY src ./src
RUN mvn -o -C -q -DskipTests package || mvn -C -q -DskipTests package

FROM eclipse-temurin:11.0.33_10-jre-alpine-3.24@sha256:403eef35e7d44e61a4532dde4cd23c577e1828ae6052a12f7a0af7076028e2a5
WORKDIR /app
COPY --from=build /src/target/environment-registry-1.0.0.jar /app/service.jar
USER 1000:1000
CMD ["java", "-jar", "/app/service.jar"]

//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	forecastsGroup := r.Group("/forecasts")
	patientsGroup := r.Group("/patients")
	coursesGroup := r.Group("/courses")
	r.Match([]string{http.MethodPost}, "/programs/split", SplitProgramsHandler{}.handle)
	forecastsGroup.POST("/restore", RestoreForecasts)
	forecastsGroup.POST("/restore/draft", StoreRestoreForecasts)
	patientsGroup.POST("/reconcile", ReconcilePatients)
	registerPausePromotions(r)
	r.Match([]string{http.MethodPost}, "/installments/reconcile", ReconcileInstallmentsHandler{}.handle)
	coursesGroup.POST("/submit", SubmitCourses)
}

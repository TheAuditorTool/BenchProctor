//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	r.UseRawPath = true
	r.POST("/inspections/reconcile/:id", ReconcileInspections)
	r.POST("/inspections/confirm", ConfirmInspections)
	r.POST("/trainings/resume", ResumeTrainings)
	registerSplitAppointments(r)
	r.POST("/fleets/lock", LockFleets)
	r.Handle(http.MethodPost, "/wishlists/show/:id", gin.HandlerFunc(ShowWishlists))
}

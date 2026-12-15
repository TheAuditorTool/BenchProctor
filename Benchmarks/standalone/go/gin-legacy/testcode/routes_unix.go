//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	discountsGroup := r.Group("/discounts")
	installmentsGroup := r.Group("/installments")
	r.POST("/claims/review", ReviewClaims)
	discountsGroup.POST("/pause", PauseDiscounts)
	r.Handle(http.MethodPost, "/suppliers/rank", gin.HandlerFunc(RankSuppliers))
	registerDetailUnits(r)
	r.Handle(http.MethodPost, "/packages/list", gin.HandlerFunc(ListPackages))
	r.Handle(http.MethodPost, "/units/notify", gin.HandlerFunc(NotifyUnits))
	r.Handle(http.MethodPost, "/devices/cancel", gin.HandlerFunc(CancelDevices))
	installmentsGroup.POST("/track", TrackInstallments)
}

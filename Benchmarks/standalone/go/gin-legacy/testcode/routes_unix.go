//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	r.UseRawPath = true
	registerExtendTeams(r)
	r.Match([]string{http.MethodPost}, "/shipments/merge", MergeShipmentsHandler{}.handle)
	r.Handle(http.MethodPost, "/lots/settle", gin.HandlerFunc(SettleLots))
	registerActivateTimesheets(r)
	registerReopenInvoices(r)
	r.POST("/deposits/price", PriceDeposits)
}

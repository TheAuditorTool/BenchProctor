//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	registerBatchCoupons(r)
	r.Handle(http.MethodPost, "/tenants/plan", gin.HandlerFunc(PlanTenants))
	r.Handle(http.MethodPost, "/tenants/plan/draft", gin.HandlerFunc(StorePlanTenants))
	r.Match([]string{http.MethodPost}, "/credits/duplicate", DuplicateCreditsHandler{}.handle)
	r.Match([]string{http.MethodPost}, "/payouts/list", ListPayoutsHandler{}.handle)
	registerReconcileLocations(r)
	registerSplitDispatches(r)
}

//go:build unix

package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterUnixRoutes(r *gin.Engine) {
	partnersGroup := r.Group("/partners")
	r.Match([]string{http.MethodPost}, "/proposals/assign", AssignProposalsHandler{}.handle)
	partnersGroup.POST("/unlock", UnlockPartners)
	r.Match([]string{http.MethodPost}, "/deposits/finalize", FinalizeDepositsHandler{}.handle)
	r.POST("/departments/confirm", ConfirmDepartments)
	r.Handle(http.MethodPost, "/lessons/unlock", gin.HandlerFunc(UnlockLessons))
	r.Match([]string{http.MethodPost}, "/workorders/pause", PauseWorkordersHandler{}.handle)
}

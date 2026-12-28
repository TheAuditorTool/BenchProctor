// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileForecasts(c *gin.Context) {
	snapshot := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(snapshot)
	segments := strings.Split(snapshot, ",")
	data := strings.Join(segments, " ")
	elementColumn := c.GetHeader("X-Direction")
	if elementColumn == "" {
		elementColumn = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(elementColumn) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", elementColumn)
	sheetBlock := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !sheetBlock[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func registerReconcileForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/reconcile", ReconcileForecasts)
}

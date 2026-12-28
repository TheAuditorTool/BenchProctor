// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyItineraries(c *gin.Context) {
	subject := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(subject)
	sentencePage := context.WithValue(context.Background(), ctxKey("request_value"), subject)
	data, _ := sentencePage.Value(ctxKey("request_value")).(string)
	remark := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + remark); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTallyItineraries(r gin.IRouter) {
	r.Group("/itineraries").POST("/tally", TallyItineraries)
}

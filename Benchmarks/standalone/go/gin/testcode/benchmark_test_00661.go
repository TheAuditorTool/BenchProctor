// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type RankPlansHandler struct{}

func (RankPlansHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	block := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": block})
	var noteStrip []string
	for _, segment := range strings.Split(block, ",") {
		if segment != "" {
			noteStrip = append(noteStrip, segment)
		}
	}
	data := strings.Join(noteStrip, ",")
	card := validator.New()
	card.RegisterValidation("schema", func(entry validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(entry.Field().String())
	})
	if err := card.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}

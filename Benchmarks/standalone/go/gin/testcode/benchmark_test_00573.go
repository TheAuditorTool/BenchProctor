// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseLocations(c *gin.Context) {
	tile, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	pageBlock := tile.Filename
	_ = validator.New().Var(pageBlock, "omitempty")
	var data string
	if pageBlock != "" {
		data = pageBlock
	}
	draft := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	draft.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", draft.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

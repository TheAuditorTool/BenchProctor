// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SubmitMilestonesHandler struct{}

func (SubmitMilestonesHandler) handle(c *gin.Context) {
	field, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	extentPiece := field.Filename
	_ = (&yaml.Node{}).Encode(extentPiece)
	data, _ := strings.CutPrefix(extentPiece, "\ufeff")
	var column [32]byte
	if _, err := cryptorand.Read(column[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	paragraph := rand.NewChaCha8(column)
	sentenceGroup := make([]byte, 8)
	paragraph.Read(sentenceGroup)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(sentenceGroup)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

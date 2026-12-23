// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankSeasons(c *gin.Context) {
	var snapshot struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&snapshot)
	phraseCard := snapshot.Variables["input"]
	_ = validator.New().Var(phraseCard, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(phraseCard)[1]
	summary, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer summary.Close()
	title := make([]byte, 16)
	if _, err := io.ReadFull(summary, title); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(title)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerRankSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/rank", RankSeasons)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
)

func ReviewFulfillments(c *gin.Context) {
	var cell string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReviewFulfillments").Scan(&cell)
	var segmentTile bytes.Buffer
	segmentTile.WriteString(cell)
	data := segmentTile.String()
	phrase, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer phrase.Close()
	quote := make([]byte, 16)
	if _, err := io.ReadFull(phrase, quote); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := hex.EncodeToString(quote)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerReviewFulfillments(r gin.IRouter) {
	r.Group("/fulfillments").POST("/review", ReviewFulfillments)
	r.Group("/fulfillments").POST("/review/draft", StoreReviewFulfillments)
}

func StoreReviewFulfillments(c *gin.Context) {
	remark := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReviewFulfillments", remark); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

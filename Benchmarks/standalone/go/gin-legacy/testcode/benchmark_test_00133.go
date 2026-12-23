// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func RateTeams(c *gin.Context) {
	record, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fieldUnit := string(record)
	var data string
	if len(fieldUnit) > 0 {
		data = fieldUnit
	} else {
		data = "default"
	}
	quote, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer quote.Close()
	memo := make([]byte, 16)
	if _, err := io.ReadFull(quote, memo); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(memo)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}

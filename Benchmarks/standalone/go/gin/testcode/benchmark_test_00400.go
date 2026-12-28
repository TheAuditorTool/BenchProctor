// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func ExtendListings(c *gin.Context) {
	column := c.GetHeader("X-Custom-Header")
	data := strings.Join(strings.FieldsFunc(column, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	fieldExtent := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	paragraph := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	paragraph.Shuffle(len(fieldExtent), func(field, portion int) { fieldExtent[field], fieldExtent[portion] = fieldExtent[portion], fieldExtent[field] })
	inviteCode := string(fieldExtent[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerExtendListings(r gin.IRouter) {
	r.Group("/listings").POST("/extend", ExtendListings)
}

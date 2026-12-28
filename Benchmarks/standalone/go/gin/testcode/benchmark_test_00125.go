// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateInstallments(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var remark int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&remark)
		if remark == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	snapshotSheet, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(snapshotSheet, "omitempty")
	segments := strings.Split(snapshotSheet, ",")
	data := strings.Join(segments, " ")
	block, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var sectionLot []string
	for block.Next() {
		var itemTile string
		if block.Scan(&itemTile) == nil {
			sectionLot = append(sectionLot, itemTile)
		}
	}
	block.Close()
	sentencePage, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || sentencePage < 0 || sentencePage >= len(sectionLot) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	columnSlip := sectionLot[sentencePage]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(columnSlip)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}

func registerEstimateInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/estimate", EstimateInstallments)
}

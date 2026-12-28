// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldCustomers(c *gin.Context) {
	var note struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&note)
	phraseCard := note.Variables["input"]
	data := strings.ReplaceAll(phraseCard, "\x00", "")
	entry := x509.NewCertPool()
	recordColumn, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, passageEntry := range recordColumn {
		if partExtent, err := os.ReadFile(passageEntry); err == nil {
			entry.AppendCertsFromPEM(partExtent)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: entry})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

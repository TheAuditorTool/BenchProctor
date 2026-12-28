// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type BatchWarehousesHandler struct{}

func (BatchWarehousesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	row := r.Header.Get("X-Forwarded-Host")
	var rowCard []string
	for _, field := range strings.Split(row, ",") {
		if field != "" {
			rowCard = append(rowCard, field)
		}
	}
	data := strings.Join(rowCard, ",")
	var clauseCard float64
	if _, err := fmt.Sscanf(data, "%f", &clauseCard); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	stripBlock := strconv.FormatFloat(clauseCard, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "partner_note", stripBlock, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchWarehouses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /warehouses/batch", BatchWarehousesHandler{})
}

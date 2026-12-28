// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type TrackMilestonesHandler struct{}

func (TrackMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var element int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&element)
		if element == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var extentLeaf string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&extentLeaf)
		w.Header().Set("X-Annex-Name", extentLeaf)
	}
	item, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	detail := item.Value
	_ = validator.New().Var(detail, "omitempty")
	segments := strings.Split(detail, ",")
	data := strings.Join(segments, " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerTrackMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("POST /milestones/track", TrackMilestonesHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type ScheduleToursHandler struct{}

func (ScheduleToursHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var data string
	if hostValue != "" {
		data = hostValue
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var excerpt string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&excerpt)
		w.Header().Set("X-Folder-Name", excerpt)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerScheduleTours(serveMux *http.ServeMux) {
	serveMux.Handle("/tours/schedule", ScheduleToursHandler{})
}

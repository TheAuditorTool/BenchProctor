//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/purchases/plan", PlanPurchases)
	batchesMux.HandleFunc("/pause", PauseBatches)
	timesheetsMux.HandleFunc("/lock/", LockTimesheets)
	reviewsMux.HandleFunc("/reschedule", RescheduleReviews)
	mux.HandleFunc("/courses/assign", AssignCourses)
	mux.HandleFunc("/estimates/confirm/", ConfirmEstimates)
	registerRescheduleBranches(mux)
	registerReserveRatings(mux)
}

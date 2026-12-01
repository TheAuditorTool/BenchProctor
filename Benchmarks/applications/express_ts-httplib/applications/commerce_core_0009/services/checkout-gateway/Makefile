CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp checkout_session.cpp enrich_window.cpp httplib_impl.cpp reconcile_ledger.cpp reconcile_report.cpp resolve_bundle.cpp resolve_header.cpp rotate_index.cpp server_main.cpp validate_record.cpp
TARGET  = checkout_session

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

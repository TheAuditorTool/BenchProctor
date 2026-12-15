CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp audit_checkpoint.cpp audit_report.cpp build_window.cpp enrich_digest.cpp export_config.cpp format_ledger.cpp server_main.cpp share_grant.cpp
TARGET  = share_grant

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

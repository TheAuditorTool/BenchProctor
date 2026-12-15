CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = alert_route.cpp annotate_alert.cpp annotate_receipt.cpp app_db.cpp audit_trace.cpp merge_ledger.cpp normalize_config.cpp rotate_digest.cpp server_main.cpp summarize_manifest.cpp
TARGET  = alert_route

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

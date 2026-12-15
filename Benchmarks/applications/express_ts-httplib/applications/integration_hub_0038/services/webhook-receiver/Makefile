CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_schedule.cpp app_db.cpp audit_window.cpp collect_mapping.cpp enrich_receipt.cpp fetch_bundle.cpp render_mapping.cpp server_main.cpp webhook_accept.cpp
TARGET  = webhook_accept

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

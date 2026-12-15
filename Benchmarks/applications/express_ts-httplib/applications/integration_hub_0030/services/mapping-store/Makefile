CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp enrich_webhook.cpp fetch_receipt.cpp field_mapping.cpp format_connector.cpp format_webhook.cpp load_snapshot.cpp reconcile_record.cpp server_main.cpp
TARGET  = field_mapping

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

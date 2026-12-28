CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_fulfillment.cpp audit_summary.cpp compact_digest.cpp price_quote.cpp publish_threshold.cpp reconcile_manifest.cpp render_record.cpp rotate_profile.cpp server_main.cpp
TARGET  = price_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = annotate_approval.cpp audit_manifest.cpp build_index.cpp enrich_config.cpp fetch_receipt.cpp format_manifest.cpp render_schedule.cpp rollback_trigger.cpp server_main.cpp
TARGET  = rollback_trigger

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

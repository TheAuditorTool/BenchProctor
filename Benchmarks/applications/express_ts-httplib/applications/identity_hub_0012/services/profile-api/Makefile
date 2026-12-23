CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_policy.cpp app_db.cpp archive_manifest.cpp collect_manifest.cpp compact_batch.cpp compact_index.cpp profile_update.cpp publish_report.cpp server_main.cpp
TARGET  = profile_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

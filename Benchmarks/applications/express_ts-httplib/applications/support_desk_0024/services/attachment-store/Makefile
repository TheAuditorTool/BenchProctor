CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp attachment_store.cpp build_report.cpp compact_index.cpp compact_threshold.cpp httplib_impl.cpp merge_manifest.cpp reconcile_header.cpp rotate_policy.cpp server_main.cpp
TARGET  = attachment_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

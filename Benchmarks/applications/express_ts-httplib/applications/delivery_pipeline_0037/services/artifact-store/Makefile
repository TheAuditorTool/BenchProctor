CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp archive_bundle.cpp artifact_publish.cpp compact_index.cpp compact_manifest.cpp httplib_impl.cpp merge_digest.cpp server_main.cpp validate_threshold.cpp verify_header.cpp
TARGET  = artifact_publish

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

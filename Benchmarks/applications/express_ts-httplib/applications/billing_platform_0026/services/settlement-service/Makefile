CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_manifest.cpp app_db.cpp export_batch.cpp fetch_bundle.cpp httplib_impl.cpp merge_bundle.cpp publish_manifest.cpp resolve_statement.cpp server_main.cpp settlement_batch.cpp
TARGET  = settlement_batch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

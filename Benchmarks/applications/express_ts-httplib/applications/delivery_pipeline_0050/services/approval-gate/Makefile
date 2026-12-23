CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_artifact.cpp annotate_index.cpp app_db.cpp approval_request.cpp publish_index.cpp resolve_index.cpp server_main.cpp verify_index.cpp verify_report.cpp
TARGET  = approval_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

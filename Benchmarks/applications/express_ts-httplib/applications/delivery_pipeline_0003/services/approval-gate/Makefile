CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = approval_request.cpp audit_index.cpp publish_canary.cpp reconcile_receipt.cpp render_index.cpp server_main.cpp summarize_header.cpp validate_batch.cpp verify_digest.cpp
TARGET  = approval_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

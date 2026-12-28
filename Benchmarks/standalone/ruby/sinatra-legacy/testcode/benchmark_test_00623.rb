# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "yaml"

class DuplicateInvoices < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/invoices/duplicate" do
    user_input = request.body.read
    data, = user_input.to_s.partition("\0")
    page_record = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if page_record.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    remark_sheet, _, strip_page = data.to_s.rpartition(".")
    slot_entry = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", page_record, remark_sheet))
    unless !remark_sheet.empty? && strip_page.bytesize == slot_entry.bytesize && OpenSSL.fixed_length_secure_compare(slot_entry, strip_page)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(remark_sheet)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end

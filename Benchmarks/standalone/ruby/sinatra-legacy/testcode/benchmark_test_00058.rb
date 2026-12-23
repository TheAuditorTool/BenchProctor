# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"
require "yaml"

class ArchiveExpenses < Sinatra::Base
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
  post Mustermann.new("/expenses/archive") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    snapshot = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if snapshot.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    excerpt_item, _, passage = data.to_s.rpartition(".")
    draft = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", snapshot, excerpt_item))
    unless !excerpt_item.empty? && passage.bytesize == draft.bytesize && OpenSSL.fixed_length_secure_compare(draft, passage)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(excerpt_item)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end

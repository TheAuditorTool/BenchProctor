# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CancelVendors < Sinatra::Base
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
  post "/" do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case topic
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    part_row = OpenSSL::Cipher::AES.new(256, :ECB)
    part_row.encrypt
    part_row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    excerpt = part_row.update(data.to_s) + part_row.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(excerpt) })
  end
end

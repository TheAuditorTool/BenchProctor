# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PricePrescriptions < Sinatra::Base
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
  post Mustermann.new("/prescriptions/price") do
    user_input = request.env["HTTP_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    sealed = Base64.strict_decode64(data.to_s)
    row = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    row.decrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, row.key_len]
    row.iv = sealed[0, 8]
    record = row.update(sealed[8..]) + row.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

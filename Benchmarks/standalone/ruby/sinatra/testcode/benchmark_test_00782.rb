# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ListCoupons < Sinatra::Base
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
  post Mustermann.new("/coupons/list") do
    user_input = request.env["HTTP_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    sealed = Base64.strict_decode64(data.to_s)
    part_group = OpenSSL::Cipher::AES256.new(:GCM)
    part_group.decrypt
    part_group.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, part_group.key_len]
    part_group.iv = sealed[0, 12]
    part_group.auth_tag = sealed[-16, 16]
    record = part_group.update(sealed[12...-16]) + part_group.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

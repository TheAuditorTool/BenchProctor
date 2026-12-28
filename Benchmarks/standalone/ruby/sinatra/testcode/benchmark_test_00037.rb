# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ApproveCoupons < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    sealed = Base64.strict_decode64(data.to_s)
    page = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    page.decrypt
    page.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, page.key_len]
    page.iv = sealed[0, 8]
    record = page.update(sealed[8..]) + page.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

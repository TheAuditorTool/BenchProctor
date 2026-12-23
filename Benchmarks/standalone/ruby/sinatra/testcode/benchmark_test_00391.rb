# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class RescheduleFulfillments < Sinatra::Base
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
    section = user_input.split(',')
    data = section.join(' ')
    sealed = Base64.strict_decode64(data.to_s)
    draft_extent = OpenSSL::Cipher::AES256.new(:GCM)
    draft_extent.decrypt
    draft_extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, draft_extent.key_len]
    draft_extent.iv = sealed[0, 12]
    draft_extent.auth_tag = sealed[-16, 16]
    record = draft_extent.update(sealed[12...-16]) + draft_extent.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

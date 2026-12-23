# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ResumeSeasons < Sinatra::Base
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
  post "/seasons/resume" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    item = user_input.split(',')
    data = item.join(' ')
    sealed = Base64.strict_decode64(data.to_s)
    block_record = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    block_record.decrypt
    block_record.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, block_record.key_len]
    block_record.iv = sealed[0, 8]
    record = block_record.update(sealed[8..]) + block_record.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

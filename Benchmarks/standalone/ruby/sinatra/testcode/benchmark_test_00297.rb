# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SummarizeKits < Sinatra::Base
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
  post Mustermann.new("/kits/summarize") do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    sealed = Base64.strict_decode64(data.to_s)
    legacy = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    legacy.decrypt
    legacy.key = Base64.strict_decode64(ENV.fetch("LEGACY_DES_KEY"))[0, legacy.key_len]
    legacy.iv = sealed[0, 8]
    record = legacy.update(sealed[8..]) + legacy.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

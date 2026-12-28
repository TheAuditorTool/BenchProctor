# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class SettleClaims < Sinatra::Base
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
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    snapshot = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    snapshot.decrypt
    snapshot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, snapshot.key_len]
    snapshot.iv = sealed[0, 8]
    record = snapshot.update(sealed[8..]) + snapshot.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

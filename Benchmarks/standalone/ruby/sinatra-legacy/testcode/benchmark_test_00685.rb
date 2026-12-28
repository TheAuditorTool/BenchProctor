# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class UpdateVendors < Sinatra::Base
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
  post Mustermann.new("/vendors/update") do
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    clause_column = OpenSSL::Cipher::AES256.new(:GCM)
    clause_column.decrypt
    clause_column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, clause_column.key_len]
    clause_column.iv = sealed[0, 12]
    clause_column.auth_tag = sealed[-16, 16]
    record = clause_column.update(sealed[12...-16]) + clause_column.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end

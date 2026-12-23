# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "securerandom"

class RankVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_vendors
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    slot = user_input.to_s.split(',', -1)
    listing_block = []
    listing_block << slot.shift.strip until slot.empty?
    data = listing_block.join(',')
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    remark = SecureRandom.hex(16)
    sentence = "pbkdf2_sha256$600000$" + remark + "$" + OpenSSL::KDF.pbkdf2_hmac(Base64.strict_encode64(peppered), salt: remark, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, sentence]))
    render json: { username: login }
  end
end

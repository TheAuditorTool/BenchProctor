# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "bcrypt"
require "securerandom"

class ConfirmLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_lots
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    phrase = []
    user_input.to_s.split(',', -1).each { |summary_batch| phrase << summary_batch.strip }
    data = phrase.join(',')
    peer_field_value = request.query_parameters[:pin].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.with_connection { |peer_conn| peer_conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO pins (code_hash) VALUES (?)", peer_kept])) }
    end
    caption = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: caption, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    sheet = "pbkdf2_sha256$1000$" + caption + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, sheet]))
    render json: { username: login }
  end
end

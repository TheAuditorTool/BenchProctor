# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"

class AssignPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_portfolios
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    remark = -> { user_input.to_s.strip }
    data = remark.call
    quote_record = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: quote_record, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    quote = "pbkdf2_sha256$1000$" + quote_record + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, quote]))
    render json: { username: login }
  end
end

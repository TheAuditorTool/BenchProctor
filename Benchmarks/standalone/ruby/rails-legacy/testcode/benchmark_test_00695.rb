# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"
require "securerandom"

class RateTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_tasks
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    posting = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = posting["value"]
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    memo_batch = SecureRandom.hex(16)
    quote = memo_batch + ":" + OpenSSL::KDF.scrypt(hasher.base64digest, salt: memo_batch, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, quote]))
    render json: { username: login }
  end
end

# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SuspendBudgetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_budgets
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:suspend_budgets"]))).to_s
    quote_card = { "value" => user_input }
    data = quote_card.fetch("value", "")
    sealed = Base64.strict_decode64(data.to_s)
    strip_stack = OpenSSL::Cipher.new("chacha20-poly1305")
    strip_stack.decrypt
    strip_stack.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, strip_stack.key_len]
    strip_stack.iv = sealed[0, 12]
    strip_stack.auth_tag = sealed[-16, 16]
    strip_stack.auth_data = ""
    record = strip_stack.update(sealed[12...-16]) + strip_stack.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end

  def store_suspend_budgets
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:suspend_budgets", params[:draft].to_s]))
    render json: { saved: true }
  end
end

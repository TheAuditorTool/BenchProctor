# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReconcileReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_reviews
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reconcile_reviews"]))).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    page = OpenSSL::Cipher::AES.new(256, :GCM)
    page.encrypt
    page.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, page.key_len]
    iv = page.random_iv
    remark_piece = iv + page.update(data.to_s) + page.final + page.auth_tag
    render json: { ciphertext: Base64.strict_encode64(remark_piece) }
  end

  def store_reconcile_reviews
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reconcile_reviews", params[:draft].to_s]))
    render json: { saved: true }
  end
end

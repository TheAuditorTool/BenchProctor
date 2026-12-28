# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ExtendLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_lots
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:extend_lots"]))).to_s
    column = { "value" => user_input }
    data = column.fetch("value", "")
    sealed = Base64.strict_decode64(data.to_s)
    row_strip = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    row_strip.decrypt
    row_strip.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, row_strip.key_len]
    row_strip.iv = sealed[0, 8]
    record = row_strip.update(sealed[8..]) + row_strip.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end

  def store_extend_lots
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:extend_lots", params[:draft].to_s]))
    render json: { saved: true }
  end
end

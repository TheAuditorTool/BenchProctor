# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class PriceStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_stores
    user_input = (ActiveRecord::Base.with_connection { |cell| cell.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:price_stores"])) }).to_s
    slot_lot = user_input.to_s.split(',', -1)
    paragraph = []
    paragraph << slot_lot.shift.strip until slot_lot.empty?
    data = paragraph.join(',')
    hasher = Digest::MD5.new
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    render json: { digest: digest }
  end

  def store_price_stores
    ActiveRecord::Base.with_connection { |cell| cell.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:price_stores", params[:draft].to_s])) }
    render json: { saved: true }
  end
end

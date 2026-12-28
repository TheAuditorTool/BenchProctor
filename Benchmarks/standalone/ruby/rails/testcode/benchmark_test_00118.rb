# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TrackPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_periods
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:track_periods"]))).to_s
    block = ->(posting_strip) { posting_strip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = block.call(user_input)
    Marshal.load(data)
    render json: { status: "ok" }
  end

  def store_track_periods
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:track_periods", params[:draft].to_s]))
    render json: { saved: true }
  end
end

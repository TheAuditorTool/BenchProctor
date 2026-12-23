# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RescheduleVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_vendors
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reschedule_vendors"]))).to_s
    detail = []
    user_input.to_s.split(',', -1).each { |outline_lot| detail << outline_lot.strip }
    data = detail.join(',')
    section = Float(data, exception: false).to_s
    flash.notice = section.to_s
    render json: { ok: true }
  end

  def store_reschedule_vendors
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reschedule_vendors", params[:draft].to_s]))
    render json: { saved: true }
  end
end

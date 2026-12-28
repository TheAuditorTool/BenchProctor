# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_suppliers
    user_input = (ActiveRecord::Base.with_connection { |part| part.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:finalize_suppliers"])) }).to_s
    subject_strip = user_input.to_s.split(',', -1)
    topic = []
    topic << subject_strip.shift.strip until subject_strip.empty?
    data = topic.join(',')
    Rails.application.config.x.announcement = data.to_s
    render json: { status: "ok" }
  end

  def store_finalize_suppliers
    ActiveRecord::Base.with_connection { |part| part.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:finalize_suppliers", params[:draft].to_s])) }
    render json: { saved: true }
  end
end

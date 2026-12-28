# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class PrioritizeDevicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_devices
    user_input = (ActiveRecord::Base.with_connection { |part| part.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:prioritize_devices"])) }).to_s
    data = format("%<value>s", value: user_input)
    digest = Digest::SHA1.base64digest(data.to_s)
    render json: { digest: digest }
  end

  def store_prioritize_devices
    ActiveRecord::Base.with_connection { |part| part.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:prioritize_devices", params[:draft].to_s])) }
    render json: { saved: true }
  end
end

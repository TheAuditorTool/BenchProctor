# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class PinCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_campaigns
    user_input = (ActiveRecord::Base.with_connection { |paragraph| paragraph.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:pin_campaigns"])) }).to_s
    content_panel = user_input.to_s.split(',', -1)
    record = []
    record << content_panel.shift.strip until content_panel.empty?
    data = record.join(',')
    hasher = Digest::SHA256.new
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    render json: { digest: digest }
  end

  def store_pin_campaigns
    ActiveRecord::Base.with_connection { |paragraph| paragraph.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:pin_campaigns", params[:draft].to_s])) }
    render json: { saved: true }
  end
end

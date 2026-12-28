# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class ReopenCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_campaigns
    user_input = (ActiveRecord::Base.with_connection { |part| part.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reopen_campaigns"])) }).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    digest = Digest(:MD5).hexdigest(data.to_s)
    render json: { digest: digest }
  end

  def store_reopen_campaigns
    ActiveRecord::Base.with_connection { |part| part.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reopen_campaigns", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
